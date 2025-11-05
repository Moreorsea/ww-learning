import { App } from 'vue'
import routes from "./routes";
import NotFoundPage from "../src/pages/404.vue"

export class Router {
  private _routes;

  constructor(routes) {
    this._routes = routes
  }

  install(app: App) {
    app.provide('router', this);

    app.config.globalProperties.$router = this;
  }

  getPath() {
    return window.location.pathname
  }

  getComponent(path: string) {
    const current = this._routes.find(router => {
      if(router.path == path) {
        return router
      }
    });

    return current ? current.component : NotFoundPage;
  }
}

export const customRouter = new Router(routes);
