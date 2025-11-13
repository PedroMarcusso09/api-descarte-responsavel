import { Test, TestingModule } from '@nestjs/testing';
import { DisposalPointController } from './disposal-point.controller';

describe('DisposalPointController', () => {
  let controller: DisposalPointController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DisposalPointController],
    }).compile();

    controller = module.get<DisposalPointController>(DisposalPointController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
