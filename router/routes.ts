import AboutPage from "../src/pages/about.vue";
import MainPage from "../src/pages/index.vue";

const routes = [
  {
    path: "/",
    component: MainPage
  },
  {
    path: "/about",
    component: AboutPage
  }
]

export default routes;
