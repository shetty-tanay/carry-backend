export type CrudType = 'create' | 'read' | 'update' | 'batchUpdate';


export type ExtraParams = {
    filters?: Record<string, any>[];
    id?: string;
    col_name?: string | string[];
    cols?: string[];
};

export type CrudData = Record<string, unknown> | Record<string, unknown>[] | null;
export type CrudResult = Record<string, unknown>[] | Record<string, unknown> | string | boolean;

export type Message = string | Record<string, any> | Record<string, any>[];
export type NotificationSeverity = 'High' | 'Medium' | 'Low';


export type Notification = {
    message: Message;
    severity?: NotificationSeverity;
    timestamp: string;
};


export type NotificationOptions = {
    module?: string;
    severity?: NotificationSeverity;
    type?: 'Info' | 'Error';
};