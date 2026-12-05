import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateCommunityService {
  constructor(private prisma: PrismaService) {}

  async getCooperatives(tenantId: string) {
    return this.prisma.cooperative.findMany({ where: { tenantId }, take: 50 });
  }

  async createCooperative(data: any) {
    return this.prisma.cooperative.create({ data });
  }

  async getGroupFinancing(tenantId: string) {
    return this.prisma.groupFinancing.findMany({ where: { tenantId }, take: 50 });
  }

  async createGroupFinancing(data: any) {
    return this.prisma.groupFinancing.create({ data });
  }

  async getGroupInsurance(tenantId: string) {
    return this.prisma.groupInsurance.findMany({ where: { tenantId }, take: 50 });
  }

  async createGroupInsurance(data: any) {
    return this.prisma.groupInsurance.create({ data });
  }

  async getCourses(tenantId: string) {
    return this.prisma.course.findMany({ where: { tenantId }, take: 50 });
  }

  async createCourse(data: any) {
    return this.prisma.course.create({ data });
  }

  async getCertifications(tenantId: string) {
    return this.prisma.certification.findMany({ where: { tenantId }, take: 50 });
  }

  async createCertification(data: any) {
    return this.prisma.certification.create({ data });
  }

  async getEnrollments(tenantId: string) {
    return this.prisma.enrollment.findMany({ where: { tenantId }, take: 50 });
  }

  async createEnrollment(data: any) {
    return this.prisma.enrollment.create({ data });
  }

  async getDiscussions(tenantId: string) {
    return this.prisma.discussion.findMany({ where: { tenantId }, take: 50 });
  }

  async createDiscussion(data: any) {
    return this.prisma.discussion.create({ data });
  }

  async getExpertPanels(tenantId: string) {
    return this.prisma.expertPanel.findMany({ where: { tenantId }, take: 50 });
  }

  async createExpertPanel(data: any) {
    return this.prisma.expertPanel.create({ data });
  }

  async getExpertAdvice(tenantId: string) {
    return this.prisma.expertAdvice.findMany({ where: { tenantId }, take: 50 });
  }

  async createExpertAdvice(data: any) {
    return this.prisma.expertAdvice.create({ data });
  }

  async getGreenJobs(tenantId: string) {
    return this.prisma.greenJob.findMany({ where: { tenantId }, take: 50 });
  }

  async createGreenJob(data: any) {
    return this.prisma.greenJob.create({ data });
  }

  async getClimateJobs(tenantId: string) {
    return this.prisma.climateJob.findMany({ where: { tenantId }, take: 50 });
  }

  async createClimateJob(data: any) {
    return this.prisma.climateJob.create({ data });
  }
}
