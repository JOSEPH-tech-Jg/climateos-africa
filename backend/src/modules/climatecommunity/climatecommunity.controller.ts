import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { COMMUNITY_ROLES } from '../../common/roles';
import { ClimateCommunityService } from './climatecommunity.service';

@Controller('climatecommunity')
@Roles(...COMMUNITY_ROLES)
export class ClimateCommunityController {
  constructor(private readonly service: ClimateCommunityService) {}

  @Get('cooperatives')
  async getCooperatives(@Tenant() tenantId: string) {
    return this.service.getCooperatives(tenantId);
  }

  @Post('cooperatives')
  async createCooperative(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCooperative(data);
  }

  @Get('group-financing')
  async getGroupFinancing(@Tenant() tenantId: string) {
    return this.service.getGroupFinancing(tenantId);
  }

  @Post('group-financing')
  async createGroupFinancing(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createGroupFinancing(data);
  }

  @Get('group-insurance')
  async getGroupInsurance(@Tenant() tenantId: string) {
    return this.service.getGroupInsurance(tenantId);
  }

  @Post('group-insurance')
  async createGroupInsurance(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createGroupInsurance(data);
  }

  @Get('courses')
  async getCourses(@Tenant() tenantId: string) {
    return this.service.getCourses(tenantId);
  }

  @Post('courses')
  async createCourse(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCourse(data);
  }

  @Get('certifications')
  async getCertifications(@Tenant() tenantId: string) {
    return this.service.getCertifications(tenantId);
  }

  @Post('certifications')
  async createCertification(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCertification(data);
  }

  @Get('enrollments')
  async getEnrollments(@Tenant() tenantId: string) {
    return this.service.getEnrollments(tenantId);
  }

  @Post('enrollments')
  async createEnrollment(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createEnrollment(data);
  }

  @Get('discussions')
  async getDiscussions(@Tenant() tenantId: string) {
    return this.service.getDiscussions(tenantId);
  }

  @Post('discussions')
  async createDiscussion(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createDiscussion(data);
  }

  @Get('expert-panels')
  async getExpertPanels(@Tenant() tenantId: string) {
    return this.service.getExpertPanels(tenantId);
  }

  @Post('expert-panels')
  async createExpertPanel(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createExpertPanel(data);
  }

  @Get('expert-advice')
  async getExpertAdvice(@Tenant() tenantId: string) {
    return this.service.getExpertAdvice(tenantId);
  }

  @Post('expert-advice')
  async createExpertAdvice(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createExpertAdvice(data);
  }

  @Get('green-jobs')
  async getGreenJobs(@Tenant() tenantId: string) {
    return this.service.getGreenJobs(tenantId);
  }

  @Post('green-jobs')
  async createGreenJob(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createGreenJob(data);
  }

  @Get('climate-jobs')
  async getClimateJobs(@Tenant() tenantId: string) {
    return this.service.getClimateJobs(tenantId);
  }

  @Post('climate-jobs')
  async createClimateJob(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createClimateJob(data);
  }
}
