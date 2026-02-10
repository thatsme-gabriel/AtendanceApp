import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { access } from 'fs';
import { promisify } from 'util';
import { JwtService } from '@nestjs/jwt';

const scrypt = promisify(_scrypt);

interface User {
    email: string;
    password: string;
    userId?: number;
}

const users: User[] = [];

@Injectable()
export class AuthService {

    constructor(private jwtService: JwtService) {}

    async signUp(email: string, password: string) {
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return new BadRequestException('Email in use');
        }

        const salt = randomBytes(8).toString('hex');
        const hash = await scrypt(password, salt, 32) as Buffer;
        const hashAndSalt = `${salt}.${hash.toString('hex')}`;

        const user = {
            email,
            password: hashAndSalt
        }

        users.push(user);
        const { password: _, ...rest } = user;
        return rest;
    }

    async signIn(email: string, password: string) {
        const user = users.find(user => user.email === email);
        if (!user) {
            return new UnauthorizedException('Invalid credentials');
        }

        user.password.split('.');
        const [salt, storedHash] = user.password.split('.');
        const hash = await scrypt(password, salt, 32) as Buffer;

        if(storedHash !== hash.toString('hex')) {
            return new UnauthorizedException('Invalid credentials');
        } 

        // console.log('User signed in successfully', user);
        // const { password: _, ...rest } = user;
        // return rest;

        const payload = { username: user.email, sub: user.userId };
        return {accessToken: this.jwtService.sign(payload)};
    }
}
