import type { ProjectType, TeamMemberType } from "../types";

export const isManager = (managerId: ProjectType['manager'], userId: TeamMemberType['_id']) => {
    return managerId === userId
}