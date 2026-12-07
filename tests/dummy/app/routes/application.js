import Route from '@ember/routing/route';
import { getOwner } from '@ember/application';

export default class ApplicationRoute extends Route {
  beforeModel() {
    // `service` is only exported from `@ember/service` since Ember 4.1, and
    // `inject` was removed in Ember 7, so look it up to support both.
    const assetLoader = getOwner(this).lookup('service:asset-loader');

    return assetLoader.loadBundle('test');
  }
}
