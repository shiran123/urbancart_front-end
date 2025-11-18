import { takeEvery, put, delay, all } from 'redux-saga/effects';
import { increment } from '../reducers/counterSlice';

function* asyncIncrement() {
  yield delay(1000);
  yield put(increment());
}

function* watchAsyncIncrement() {
  yield takeEvery('counter/asyncIncrement', asyncIncrement);
}

export default function* counterSaga() {
  yield all([watchAsyncIncrement()]);
}
