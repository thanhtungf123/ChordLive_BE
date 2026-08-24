import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  constructor() {}

  private extractYouTubeUrl(message: string): string | null {
    const urlRegex = /(https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/[^\s]+)/g;
    const matches = message.match(urlRegex);
    return matches ? matches[0] : null;
  }

  async chat(messages: Array<{role: string, content: string}>): Promise<string> {
    if (!messages || messages.length === 0) return "";
    
    const lastMessageText = messages[messages.length - 1].content;
    const youtubeUrl = this.extractYouTubeUrl(lastMessageText);

    try {
      this.logger.log(`Forwarding request to Python Microservice. Audio included: ${!!youtubeUrl}`);
      
      const aiUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';
      const response = await fetch(`${aiUrl}/api/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messages,
          youtube_url: youtubeUrl
        })
      });

      if (!response.ok) {
        throw new Error(`Python Microservice returned status: ${response.status}`);
      }

      const data = await response.json();
      return data.response || "Lỗi: Không nhận được phản hồi từ AI Microservice.";
      
    } catch (error: any) {
      this.logger.error('Error connecting to Python Microservice', error.stack);
      return "Xin lỗi, đã xảy ra lỗi trong quá trình xử lý yêu cầu của bạn. Chi tiết: Không thể kết nối với Python Microservice tại cổng 8000. Bạn đã bật thư mục ai-service chưa?";
    }
  }
}

