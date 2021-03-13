<template>
  <div id="wrap"><div id="app">
    <h1 v-if="!stream">Tuning in, please stand by...</h1>
    <playlist v-else :stream="stream" :mime="mime" :name="config.station" />
  </div></div>
</template>

<script>
import playlist from './components/playlist.vue'

export default {
  name: 'App',
  components: {playlist},
  data() {
    return {
      config: {
        station: null,
        stream:  null,
        mime:    null,
      },
    }
  },
  computed: {
    stream() {
      if (!this.config.stream) {
        return null
      }
      return this.config.stream.replace('{host}', document.location.hostname)
    }
  },
  methods: {
    sync() {
      fetch('/config')
        .then(r => r.json())
        .then(config => {
          this.config.station = config.station
          this.config.stream  = config.stream
          this.config.mime    = config.mime
        })
    }
  },
  mounted() {
    this.sync()
  }
}
</script>

<style>
body {
  margin: 0; padding: 0;
  background-color: #111;
  background-image: url(./assets/bg.jpg);
  background-size: cover;
  background-repeat: no-repeat;
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
}
#wrap {
  background-color: rgba(0,0,0, 0.5);
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  margin: 60px auto 0 auto;
  padding: 2em 1em;
  max-width: 600px;
  background-color: rgba(250, 250, 250, 0.7);
}
</style>
