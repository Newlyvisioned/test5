// Supabase > Project Settings > API. The anon key is safe to put in the browser.
const SUPABASE_URL = 'https://ufjvzhjiepmsngjmmrjv.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR-ANON-KEY';
const BUSINESS_TZ = 'America/Chicago';

const sb = supabase.createClient(https://ufjvzhjiepmsngjmmrjv.supabase.co, sb_publishable_0ZJZeiMNxhjEfsV4yUtgfA_MXtcme3i);

const fmtTime = d => new Date(d).toLocaleString('en-US', { timeZone: BUSINESS_TZ, weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const fmtMoney = c => '$' + (c / 100).toFixed(2);
const $ = id => document.getElementById(id);
