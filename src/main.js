import { createApp } from 'vue'

import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/jquery/dist/jquery.min.js";
import "../node_modules/popper.js/dist/popper.js";
import "../node_modules/bootstrap/dist/js/bootstrap.js";

import "../node_modules/font-awesome/css/font-awesome.min.css";

import App from './App.vue'

const app = createApp(App);

app.mount('#app');
