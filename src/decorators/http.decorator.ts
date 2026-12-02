import { HttpMethods } from "./http.types";

export function HttpRequest(method: HttpMethods) {
    return function (target: any) {
        console.log(method);
    }
}