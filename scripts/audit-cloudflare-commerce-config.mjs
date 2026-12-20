// Read-only IA OU PAS IA Cloudflare audit. Never print raw API replies or secret values.
import { pathToFileURL } from 'node:url';
const API = 'https://api.cloudflare.com/client/v4';
const PROJECT = 'site';
const expectedEnv = ['RESEND_API_KEY', 'RESEND_FROM', 'ATELIER_EMAIL'];

export function inspectProject(project, databases = null) {
  const prod = project?.deployment_configs?.production || {};
  const prev = project?.deployment_configs?.preview || {};
  const vars = prod.env_vars || {};
  const prodId = prod.d1_databases?.DB?.id || null;
  const known = Array.isArray(databases) ? databases : null;
  const candidate = known?.filter(db => db.name === 'iaoupasia-commandes') || [];
  const matchingDb = known?.find(db => db.uuid === prodId || db.id === prodId);
  return {
    production_branch_main: project?.production_branch === 'main',
    production_d1_binding_DB: Boolean(prodId),
    preview_d1_binding_DB: Boolean(prev.d1_databases?.DB?.id),
    production_d1_binding_matches_inventory: known ? Boolean(matchingDb) : 'unverified',
    candidate_named_iaoupasia_commandes_exists: known ? candidate.length > 0 : 'unverified',
    d1_inventory_count: known ? known.length : 'unverified',
    candidate_jurisdiction: candidate.length === 1 ? (candidate[0].jurisdiction || 'unknown') : 'unverified',
    resend_vars_present: Object.fromEntries(expectedEnv.map(name => [name, Object.hasOwn(vars, name)])),
    payments_flag: Object.hasOwn(vars, 'ENABLE_REAL_PAYMENTS')
      ? (vars.ENABLE_REAL_PAYMENTS?.type === 'plain_text' && vars.ENABLE_REAL_PAYMENTS?.value === 'true'
        ? 'true_NOT_ALLOWED_UNTIL_VALIDATED' : 'present_not_proven_enabled')
      : 'not_present',
    pages_build_output_dir: project?.build_config?.destination_dir || 'unset',
    pages_build_command_set: Boolean(project?.build_config?.build_command),
    pages_uses_functions: project?.uses_functions === true
  };
}

async function cloudflareGet(path, accountId, token) {
  const res = await fetch(API + '/accounts/' + accountId + path, {
    headers: { authorization: 'Bearer ' + token, accept: 'application/json' },
    signal: AbortSignal.timeout(20000)
  });
  // Do not output raw API error payloads; they may contain sensitive metadata.
  if (!res.ok) throw new Error('HTTP_' + res.status);
  const data = await res.json();
  if (data?.success !== true) throw new Error('API_NOT_SUCCESS');
  return data;
}

async function main() {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  if (!token || !/^[a-f0-9]{32}$/.test(accountId || '')) throw new Error('MISSING_AUTH_OR_ACCOUNT_ID');
  const pages = await cloudflareGet('/pages/projects/' + PROJECT, accountId, token);
  if (pages.result?.name !== PROJECT) throw new Error('WRONG_PAGES_PROJECT');
  let databases = null, d1Status = 'UNVERIFIED';
  try {
    const list = await cloudflareGet('/d1/database?per_page=1000&page=1', accountId, token);
    if (!Array.isArray(list.result)) throw new Error('INVALID_D1_RESPONSE');
    const total = list.result_info?.total_count;
    if (Number.isInteger(total) && total > list.result.length) {
      d1Status = 'PARTIAL_INVENTORY';
    } else {
      databases = list.result;
      d1Status = 'VERIFIED';
    }
  } catch (error) {
    d1Status = error.message === 'HTTP_403' ? 'PERMISSION_REQUIRED' : 'UNVERIFIED';
  }
  const status = inspectProject(pages.result, databases);
  console.log('CLOUDFLARE_READONLY_AUDIT ' + JSON.stringify({
    project: PROJECT, d1_inventory: d1Status, ...status,
    secrets_values_printed: false, customer_data_accessed: false, modifications_made: false
  }));
  if (status.payments_flag === 'true_NOT_ALLOWED_UNTIL_VALIDATED')
    throw new Error('PAYMENTS_FLAG_ACTIVE_REVIEW_REQUIRED');
  if (!status.production_d1_binding_DB) throw new Error('D1_PRODUCTION_BINDING_MISSING');
  if (expectedEnv.some(name => !status.resend_vars_present[name]))
    throw new Error('RESEND_PRODUCTION_CONFIGURATION_INCOMPLETE');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    const known = new Set([
      'MISSING_AUTH_OR_ACCOUNT_ID', 'WRONG_PAGES_PROJECT',
      'D1_PRODUCTION_BINDING_MISSING', 'RESEND_PRODUCTION_CONFIGURATION_INCOMPLETE',
      'PAYMENTS_FLAG_ACTIVE_REVIEW_REQUIRED'
    ]);
    console.error('CLOUDFLARE_AUDIT_BLOCKED ' +
      (known.has(error.message) ? error.message : 'CONFIGURATION_UNVERIFIED'));
    process.exitCode = 1;
  });
}
