import { Test, TestingModule } from '@nestjs/testing';
import { DisposalPointService } from './disposal-point.service';

describe('DisposalPointService', () => {
  let service: DisposalPointService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DisposalPointService],
    }).compile();

    service = module.get<DisposalPointService>(DisposalPointService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
