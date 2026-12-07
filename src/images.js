const importAll = (r) => r.keys().reduce((a, c) => {
  a[c.replace('./', '')] = r(c)
  return a
}, {});

const icons = importAll(import.meta.webpackContext('./img/icons', {
    recursive: false, 
    regExp: /\.svg$/, 
    mode: "sync"
  })
);

export default icons;