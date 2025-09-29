// Central API config for all pages
// Priority: ?api=... > <meta name="api-base" content="..."> > default
(function(){
  var qs = new URLSearchParams(location.search);
  var fromQs = qs.get('api');
  var fromMeta = (document.querySelector('meta[name="api-base"]')||{}).content;
  // Default: set to your deployed backend base URL (edit below)
  var DEFAULT_API = 'http://localhost:4000';
  window.API_BASE = (fromQs || fromMeta || DEFAULT_API).replace(/\/$/, '');
})();


