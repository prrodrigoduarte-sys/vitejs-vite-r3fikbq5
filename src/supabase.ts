import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabaseUrl = 'https://knddosboqjeaefqxdmmt.supabase.co';

// cole a sua chave anon public entre as aspas abaixo
const supabaseAnonKey = 'SUA_CHAVE_AQUI';

const isConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseAnonKey !== 'SUA_CHAVE_AQUI'
);

export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;