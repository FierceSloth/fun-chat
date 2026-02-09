import type { Component } from '@common/component';

/* ========================================================================== */
/*                              Global Interfaces                             */
/* ========================================================================== */

// prettier-ignore
export type InternalEvents =
  | 'router:navigate';

// prettier-ignore
export type SocketEvents = 
  | 'USER_LOGIN'
  | 'USER_LOGOUT'
  | 'USER_EXTERNAL_LOGIN'
  | 'USER_EXTERNAL_LOGOUT'
  | 'USER_ACTIVE'
  | 'USER_INACTIVE'
  | 'MSG_SEND'
  | 'MSG_FROM_USER'
  | "MSG_COUNT_NOT_READED_FROM_USER"
  | 'MSG_DELIVER'
  | 'MSG_READ'
  | 'MSG_DELETE'
  | 'MSG_EDIT'
  | 'ERROR';

// prettier-ignore
export type AppEvents = InternalEvents | SocketEvents;

// prettier-ignore
export type ChatEvents =
  | 'chat:open';

export interface IPage {
  render: () => void;
  destroy: () => void;
}

export interface IComponent {
  tag?: keyof HTMLElementTagNameMap;
  className?: string | string[];
  text?: string;
  attrs?: Record<string, string>;
}

export interface IComponentChild {
  className?: string[];
  children?: Component[];
}

export interface IContact {
  login: string | null;
  isLogined: boolean;
}

/* ========================================================================== */
/*                            WebSockets Interfaces                           */
/* ========================================================================== */

export interface IDefaultResponse {
  id: string | null;
  type: SocketEvents;
  payload: unknown;
}

export interface IDefaultError extends IDefaultResponse {
  id: string;
  type: 'ERROR';
  payload: {
    error: string;
  };
}

export interface IUserData {
  login: string;
  password: string;
}

export interface IUserState {
  login: string;
  isLogined: boolean;
}

export interface IAuthenticationRequest extends IDefaultResponse {
  id: string;
  type: 'USER_LOGIN';
  payload: {
    user: IUserData;
  };
}

export interface IAuthenticationResponse extends IDefaultResponse {
  id: string;
  type: 'USER_LOGIN';
  payload: {
    user: IUserState;
  };
}

export interface IGetUsersResponse {
  id: string;
  type: 'USER_ACTIVE';
  payload: {
    users: IUserState[];
  };
}

export interface IThirdPartyResponse {
  id: null;
  type: 'USER_EXTERNAL_LOGIN';
  payload: {
    user: IUserState;
  };
}

export interface IMessageData {
  id: string;
  from: string;
  to: string;
  text: string;
  datetime: number;
  status: {
    isDelivered: boolean;
    isReaded: boolean;
    isEdited: boolean;
  };
}

export interface IMessageRequest extends IDefaultResponse {
  id: string;
  type: 'MSG_SEND';
  payload: {
    message: {
      to: string;
      text: string;
    };
  };
}

export interface IMessageResponse extends IDefaultResponse {
  id: string;
  type: 'MSG_SEND';
  payload: {
    message: IMessageData;
  };
}

export interface IHistoryRequest extends IDefaultResponse {
  id: string;
  type: 'MSG_FROM_USER';
  payload: {
    user: {
      login: string;
    };
  };
}

export interface IHistoryResponse extends IDefaultResponse {
  id: string;
  type: 'MSG_FROM_USER';
  payload: {
    messages: IMessageData[];
  };
}

export interface IDeleteRequest extends IDefaultResponse {
  id: string;
  type: 'MSG_DELETE';
  payload: {
    message: {
      id: string;
    };
  };
}

export interface IDeleteResponse extends IDefaultResponse {
  id: string;
  type: 'MSG_DELETE';
  payload: {
    message: {
      id: string;
      status: {
        isDeleted: boolean;
      };
    };
  };
}

export interface IEditRequest extends IDefaultResponse {
  id: string;
  type: 'MSG_EDIT';
  payload: {
    message: {
      id: string;
      text: string;
    };
  };
}

export interface IEditResponse extends IDefaultResponse {
  id: string;
  type: 'MSG_EDIT';
  payload: {
    message: {
      id: string;
      text: string;
      status: {
        isEdited: boolean;
      };
    };
  };
}

export interface IDeliveryResponse extends IDefaultResponse {
  id: null;
  type: 'MSG_DELIVER';
  payload: {
    message: {
      id: string;
      status: {
        isDelivered: boolean;
      };
    };
  };
}

export interface IReadRequest extends IDefaultResponse {
  id: string;
  type: 'MSG_READ';
  payload: {
    message: {
      id: string;
    };
  };
}

export interface IReadResponse extends IDefaultResponse {
  id: string;
  type: 'MSG_READ';
  payload: {
    message: {
      id: string;
      status: {
        isReaded: boolean;
      };
    };
  };
}

export interface IUnreadCountRequest extends IDefaultResponse {
  id: string;
  type: 'MSG_COUNT_NOT_READED_FROM_USER';
  payload: {
    user: {
      login: string;
    };
  };
}

export interface IUnreadCountResponse extends IDefaultResponse {
  id: string;
  type: 'MSG_COUNT_NOT_READED_FROM_USER';
  payload: {
    count: number;
    responseId: string;
  };
}

/* ========================================================================== */
/*                            Validation Interfaces                           */
/* ========================================================================== */

export interface IValidateResult {
  isValid: boolean;
  errorMessage?: string;
}
