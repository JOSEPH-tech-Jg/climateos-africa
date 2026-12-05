import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateCommunityService } from './climatecommunity.service';

@Controller('climatecommunity')
export class ClimateCommunityController {
  constructor(private readonly service: ClimateCommunityService) {}

  @Get('cooperatives')
  async getCooperatives(@Query('tenantId') tenantId: string) {
    return this.service.getCooperatives(tenantId);
  }

  @Post('cooperatives')
  async createCooperative(@Body() data: any) {
    return this.service.createCooperative(data);
  }

  @Get('group-financing')
  async getGroupFinancing(@Query('tenantId') tenantId: string) {
    return this.service.getGroupFinancing(tenantId);
  }

  @Post('group-financing')
  async createGroupFinancing(@Body() data: any) {
    return this.service.createGroupFinancing(data);
  }

  @Get('group-insurance')
  async getGroupInsurance(@Query('tenantId') tenantId: string) {
    return this.service.getGroupInsurance(tenantId);
  }

  @Post('group-insurance')
  async createGroupInsurance(@Body() data: any) {
    return this.service.createGroupInsurance(data);
  }

  @Get('courses')
  async getCourses(@Query('tenantId') tenantId: string) {
    return this.service.getCourses(tenantId);
  }

  @Post('courses')
  async createCourse(@Body() data: any) {
    return this.service.createCourse(data);
  }

  @Get('certifications')
  async getCertifications(@Query('tenantId') tenantId: string) {
    return this.service.getCertifications(tenantId);
  }

  @Post('certifications')
  async createCertification(@Body() data: any) {
    return this.service.createCertification(data);
  }

  @Get('enrollments')
  async getEnrollments(@Query('tenantId') tenantId: string) {
    return this.service.getEnrollments(tenantId);
  }

  @Post('enrollments')
  async createEnrollment(@Body() data: any) {
    return this.service.createEnrollment(data);
  }

  @Get('discussions')
  async getDiscussions(@Query('tenantId') tenantId: string) {
    return this.service.getDiscussions(tenantId);
  }

  @Post('discussions')
  async createDiscussion(@Body() data: any) {
    return this.service.createDiscussion(data);
  }

  @Get('expert-panels')
  async getExpertPanels(@Query('tenantId') tenantId: string) {
    return this.service.getExpertPanels(tenantId);
  }

  @Post('expert-panels')
  async createExpertPanel(@Body() data: any) {
    return this.service.createExpertPanel(data);
  }

  @Get('expert-advice')
  async getExpertAdvice(@Query('tenantId') tenantId: string) {
    return this.service.getExpertAdvice(tenantId);
  }

  @Post('expert-advice')
  async createExpertAdvice(@Body() data: any) {
    return this.service.createExpertAdvice(data);
  }

  @Get('green-jobs')
  async getGreenJobs(@Query('tenantId') tenantId: string) {
    return this.service.getGreenJobs(tenantId);
  }

  @Post('green-jobs')
  async createGreenJob(@Body() data: any) {
    return this.service.createGreenJob(data);
  }

  @Get('climate-jobs')
  async getClimateJobs(@Query('tenantId') tenantId: string) {
    return this.service.getClimateJobs(tenantId);
  }

  @Post('climate-jobs')
  async createClimateJob(@Body() data: any) {
    return this.service.createClimateJob(data);
  }
}
