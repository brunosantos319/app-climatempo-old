/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 */
import createSagaMiddleware from 'redux-saga';
import {persistStore} from 'redux-persist';

import createStore from './CreateStore';
import rootReducer from './Ducks';
import rootSaga from './Sagas';
import persistReducers from './Persistor';

// eslint-disable-next-line no-console
const sagaMonitor = __DEV__ ? console.tron.createSagaMonitor() : null;
const sagaMiddleware = createSagaMiddleware({sagaMonitor});
const middlewares = [sagaMiddleware];
const Store = createStore(persistReducers(rootReducer), middlewares);
const Persistor = persistStore(Store);
sagaMiddleware.run(rootSaga);

export {Store, Persistor};
