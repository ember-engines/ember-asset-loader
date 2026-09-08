/**
 * A simple Error type to represent an error that occured while loading a
 * resource.
 *
 * Implemented as a function constructor rather than `class ... extends Error`
 * because this addon still transpiles to ES5, where Babel cannot reliably
 * subclass native Error.
 *
 * @class LoadError
 * @extends Error
 */

let captureErrorForStack;
if (new Error().stack) {
  captureErrorForStack = () => new Error();
} else {
  captureErrorForStack = () => {
    try { __undef__(); } catch (e) { return e; } // eslint-disable-line
  };
}

/**
 * Constructs a new LoadError with a supplied error message and an instance
 * of the AssetLoader service to use when retrying a load.
 *
 * @param {String} message
 * @param {AssetLoader} assetLoader
 */
export default function LoadError(message, assetLoader) {
  this.name = 'LoadError';
  this.message = message;
  this.loader = assetLoader;
  this.stack = captureErrorForStack().stack;
}
// Must be `Object.create(Error.prototype)`, not `new Error()`. V8 defines `stack`
// as an accessor on each Error *instance* (`Error.prototype` has no `stack` at
// all), so using an instance as the prototype makes every `this.stack = ...`
// assignment hit that inherited setter instead of creating an own property —
// leaving `error.stack` undefined, and shared across all instances.
LoadError.prototype = Object.create(Error.prototype);
Object.defineProperty(LoadError.prototype, 'constructor', {
  value: LoadError,
  writable: true,
  configurable: true,
});

/**
 * An abstract hook to define in a sub-class that specifies how to retry
 * loading the errored resource.
 */
LoadError.prototype.retryLoad = function () {
  throw new Error(`You must define a behavior for 'retryLoad' in a subclass.`);
};

/**
 * Invokes a specified method on the AssetLoader service and caches the
 * result. Should be used in implementations of the retryLoad hook.
 *
 * @protected
 */
LoadError.prototype._invokeAndCache = function (method, ...args) {
  return this._retry || (this._retry = this.loader[method](...args));
};
