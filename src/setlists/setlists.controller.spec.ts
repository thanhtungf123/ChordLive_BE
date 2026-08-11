import { Test, TestingModule } from '@nestjs/testing';
import { SetlistsController } from './setlists.controller';

describe('SetlistsController', () => {
  let controller: SetlistsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SetlistsController],
    }).compile();

    controller = module.get<SetlistsController>(SetlistsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
