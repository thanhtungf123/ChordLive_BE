import { Test, TestingModule } from '@nestjs/testing';
import { SetlistsService } from './setlists.service';

describe('SetlistsService', () => {
  let service: SetlistsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SetlistsService],
    }).compile();

    service = module.get<SetlistsService>(SetlistsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
