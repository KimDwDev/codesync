import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class GuardLocalLogin extends AuthGuard("local_user") {}