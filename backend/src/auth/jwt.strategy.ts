import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import {ExtractJwt ,Strategy} from 'passport-jwt'

@Injectable()
export class JwtStategy extends PassportStrategy(Strategy) {
    constructor(config: ConfigService) {
        super({
            secretOrKey: config.getOrThrow('JWT_SECRET'),//valida o token usando a chave secreta
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),//extrai o token do header da requisição
            ignoreExpiration: false, //não ignora a expiração do token
        })
    }

    async validate(payload: any) { //payload já validado
        return {userId: payload.sub, username: payload.username} //retorna o id e o nome do usuário para ser usado no request
    }
}