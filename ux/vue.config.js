module.exports = {
  devServer: {
    proxy: {
      '/config': {
        target: 'http://localhost:5000',
        changeOrigin: true
      },
      '/playlist': {
        target: 'http://localhost:5000',
        changeOrigin: true
      },
      '/upload': {
        target: 'http://localhost:5000',
        changeOrigin: true
      },
    }
  }
}
