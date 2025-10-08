declare namespace NodeJS {
  interface ProcessEnv {
    readonly REACT_APP_MICROSOFT_ENTRA_CLIENT_ID: string;
    readonly REACT_APP_AUTHORITY_GRAPH_API: string;
    readonly REACT_APP_REDIRECT_GRAPH_URI: string;
  }
}