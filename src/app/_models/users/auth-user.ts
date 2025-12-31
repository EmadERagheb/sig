export interface User {
    firmTypeName: string;
    firmCode: string;
    traderCode: string;
    firmSerialId: string;
    tradeSerialId: string;
    ipAddress: string;
}
export interface AuthUser  {
    user: User;
    accessToken: string;
}
