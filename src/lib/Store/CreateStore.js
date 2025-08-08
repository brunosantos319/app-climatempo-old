/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 */
import {createStore, compose, applyMiddleware} from 'redux';

export default (reducers, middlewares) => {
  const enhancer = __DEV__
    ? // eslint-disable-next-line no-console
      compose(console.tron.createEnhancer(), applyMiddleware(...middlewares))
    : applyMiddleware(...middlewares);

  return createStore(reducers, enhancer);
};
