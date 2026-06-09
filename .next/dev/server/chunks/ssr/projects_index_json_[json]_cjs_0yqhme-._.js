module.exports = [
"[project]/projects/index.json.[json].cjs [app-ssr] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/ssr/projects_index_json_[json]_cjs_0j0x1li._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/projects/index.json.[json].cjs [app-ssr] (ecmascript)");
    });
});
}),
];