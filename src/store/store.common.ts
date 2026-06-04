import { filterObject, Meta } from '../types/common-types';
import { initialState, pagination, stateType } from './store.constant';

export const getInitialState = (st: stateType): any => {
  switch (st) {
    case stateType.basic: {
      const rtn: initialState<any> = {
        loading: false,
        hasError: false,
        error: null,
        data: [],
      };
      return rtn;
    }
    case stateType.pagination: {
      const rtn: initialState<any, { meta: Meta }> = {
        loading: false,
        hasError: false,
        error: null,
        data: [],
        meta: {},
      };
      return rtn;
    }
    case stateType.filter: {
      const rtn: filterObject = {};
      return rtn;
    }
  }
};
