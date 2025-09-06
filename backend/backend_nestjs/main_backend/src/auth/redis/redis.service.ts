import { Injectable } from "@nestjs/common";
import {Redis} from "ioredis"
import { ConfigService } from "@nestjs/config" 

@Injectable()
export class RedisService extends Redis {
  constructor(config:ConfigService) {
    super({
      host : config.get("REDIS_HOST"),
      port : config.get('REDIS_PORT')
    })
  }
}
