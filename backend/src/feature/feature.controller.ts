import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from 'src/auth/current-user.decorator';
import { CurrentUserDto } from 'src/auth/current-user.dto';

@Controller('feature')
export class FeatureController {
    @Get('public')
    getPublicFeature() {
        return 'This is a public feature. You can access this without authentication.';
    }

    @Get('private')
    @UseGuards(JwtAuthGuard) 
    getPrivateFeature(@CurrentUser() user: CurrentUserDto) {
        return `This is a private feature. Your username is ${user.username}`;    
    }
}
