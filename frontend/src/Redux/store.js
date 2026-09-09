// fichier de base du redux 
import { combineReducers, configureStore, createReducer } from '@reduxjs/toolkit'
import {persistReducer} from 'redux-persist'
import {persistStore} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import userreducer from './slices/userslice'
import matierereducer from './slices/matiereslice'
import coursreducer from './slices/coursslice'

const rootReducer = combineReducers({
 user:userreducer,
 matiere:matierereducer,
 cours:coursreducer
})
const persistConfig ={key:"root",storage,version:1}
const persistedReducer = persistReducer(persistConfig,rootReducer)
export const store = configureStore({reducer:persistedReducer})
export const persistor = persistStore(store)