import { BadRequestException, Injectable, UnauthorizedException, } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from 'bcrypt';
import { User } from "./user.entity";
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService{
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
        private readonly jwtService: JwtService,
    ){}

    async register(email: string, name: string, password: string){
        const existEmail = await this.userRepo.findOne({ where: { email } });
        if (existEmail){
            throw new BadRequestException('The email is already registered')
        }

        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = this.userRepo.create({
            email,
            name,
            password: hashedPassword
        });
        console.log(newUser);
        return this.userRepo.save(newUser);
    }

    async login (email: string, password: string) {
        const user = await this.userRepo.findOneBy({ email});
        if(!user) throw new UnauthorizedException('Invalid credentials');

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) throw new UnauthorizedException('Invalid credentials');

        const payload = { sub: user.id, email: user.email};
        const token = await this.jwtService.signAsync(payload);
        console.log({access_token: token})
        return { access_token: token };
    }
}