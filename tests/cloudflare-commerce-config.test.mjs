import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inspectProject } from '../scripts/audit-cloudflare-commerce-config.mjs';

const project = {
  name: 'site', production_branch: 'main', uses_functions: true,
  build_config: { destination_dir: 'dist', build_command: 'npm run build' },
  deployment_configs: {
    production: {
      d1_databases: { DB: { id: 'database-uuid' } },
      env_vars: {
        RESEND_API_KEY: { type: 'secret_text', value: 'SHOULD_NEVER_LEAK' },
        RESEND_FROM: { type: 'plain_text', value: 'sender@example.test' },
        ATELIER_EMAIL: { type: 'plain_text', value: 'private@example.test' },
        ENABLE_REAL_PAYMENTS: { type: 'plain_text', value: 'false' }
      }
    },
    preview: { d1_databases: {} }
  }
};
test('detect D1 binding and Resend variable presence without leaking secret values', () => {
  const x = inspectProject(project,[{uuid:'database-uuid',name:'iaoupasia-commandes',jurisdiction:'eu'}]);
  assert.equal(x.production_d1_binding_DB,true);
  assert.equal(x.production_d1_binding_matches_inventory,true);
  assert.equal(x.candidate_named_iaoupasia_commandes_exists,true);
  assert.equal(x.candidate_jurisdiction,'eu');
  assert.deepEqual(x.resend_vars_present,{RESEND_API_KEY:true,RESEND_FROM:true,ATELIER_EMAIL:true});
  assert.doesNotMatch(JSON.stringify(x),/SHOULD_NEVER_LEAK|sender@example.test|private@example.test/);
});
test('absent D1 and Resend settings are not falsely reported ready',()=>{
  const x = inspectProject({name:'site',deployment_configs:{production:{env_vars:{},d1_databases:{}}}},[]);
  assert.equal(x.production_d1_binding_DB,false);
  assert.equal(x.production_d1_binding_matches_inventory,false);
  assert.equal(x.candidate_named_iaoupasia_commandes_exists,false);
  assert.deepEqual(Object.values(x.resend_vars_present),[false,false,false]);
});
test('unknown inventory stays unverified rather than assumed absent',()=>{
  const x = inspectProject(project,null);
  assert.equal(x.production_d1_binding_DB,true);
  assert.equal(x.production_d1_binding_matches_inventory,'unverified');
  assert.equal(x.candidate_named_iaoupasia_commandes_exists,'unverified');
});
test('unexpected enabled payments flag is explicitly highlighted',()=>{
  const copy = structuredClone(project);
  copy.deployment_configs.production.env_vars.ENABLE_REAL_PAYMENTS.value='true';
  assert.equal(inspectProject(copy,[]).payments_flag,'true_NOT_ALLOWED_UNTIL_VALIDATED');
});
