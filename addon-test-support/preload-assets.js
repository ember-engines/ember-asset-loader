import AssetLoader from 'ember-asset-loader/services/asset-loader';

/**
 * Preloads all the bundles specified in an asset manifest
 * to make sure all files are available for testing.
 *
 * @return {Promise}
 */
export default function preloadAssets(manifest) {
  const loader = AssetLoader.create();
  loader.pushManifest(manifest);

  const bundlePromises = Object.keys(manifest.bundles).map((bundle) =>
    loader.loadBundle(bundle)
  );
  return Promise.all(bundlePromises);
}
