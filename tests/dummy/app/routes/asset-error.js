import Route from '@ember/routing/route';
import { getOwner } from '@ember/application';

export default class AssetErrorRoute extends Route {
  beforeModel() {
    const assetLoader = getOwner(this).lookup('service:asset-loader');

    assetLoader.loadAsset({ uri: 'foo.js', type: 'js' }).catch(() => {});

    return super.beforeModel(...arguments);
  }
}
