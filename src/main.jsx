// src/main.jsx: wrap the app in the router and render it.
// HashRouter (URLs like spa.html#/projects) works on GitHub Pages, which
// cannot send every path back to one HTML file the way BrowserRouter needs.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
