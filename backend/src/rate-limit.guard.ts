import { CanActivate, ExecutionContext, HttpException, Injectable, SetMetadata } from '@nestjs/common';

interface Batas { limit: number; ttl: number }

export const Throttle = (opsi: { default: Batas }) => SetMetadata('batas', opsi.default);

const hitungan = new Map<string, { jumlah: number; reset: number }>();

@Injectable()
export class ThrottlerGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const handler = context.getHandler();
    const { limit, ttl }: Batas = Reflect.getMetadata('batas', handler) ?? { limit: 60, ttl: 60000 };
    const req = context.switchToHttp().getRequest();
    const kunci = `${context.getClass().name}.${handler.name}:${req.ip}`;
    const sekarang = Date.now();
    let data = hitungan.get(kunci);
    if (!data || data.reset <= sekarang) {
      data = { jumlah: 0, reset: sekarang + ttl };
      hitungan.set(kunci, data);
    }
    data.jumlah++;
    if (data.jumlah > limit) throw new HttpException('Terlalu banyak permintaan', 429);
    return true;
  }
}
