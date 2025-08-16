export const NHOST_CONFIG = {
  subdomain: import.meta.env.VITE_NHOST_SUBDOMAIN || '',
  region: import.meta.env.VITE_NHOST_REGION || '',
};

export const HASURA_ENDPOINT = import.meta.env.VITE_HASURA_ENDPOINT || '';