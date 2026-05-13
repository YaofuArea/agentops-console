import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../app/store';
import type {
  Workflow, AgentRun, Deployment, AuditLog, EvalRun, EvalCase, User
} from '../types';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ['Workflow', 'Run', 'Deployment', 'AuditLog', 'EvalRun', 'User'],
  endpoints: (builder) => ({
    getWorkflows: builder.query<Workflow[], { orgId: string; environment?: string }>({
      query: ({ orgId, environment }) => ({
        url: '/workflows',
        params: { orgId, environment },
      }),
      providesTags: ['Workflow'],
    }),
    getWorkflow: builder.query<Workflow, string>({
      query: (id) => `/workflows/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Workflow', id }],
    }),
    createWorkflow: builder.mutation<Workflow, Partial<Workflow>>({
      query: (body) => ({ url: '/workflows', method: 'POST', body }),
      invalidatesTags: ['Workflow'],
    }),
    updateWorkflow: builder.mutation<Workflow, { id: string; data: Partial<Workflow> }>({
      query: ({ id, data }) => ({ url: `/workflows/${id}`, method: 'PATCH', body: data }),
      invalidatesTags: (_r, _e, { id }) => [{ type: 'Workflow', id }, 'Workflow'],
    }),
    deleteWorkflow: builder.mutation<void, string>({
      query: (id) => ({ url: `/workflows/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Workflow'],
    }),
    getRuns: builder.query<AgentRun[], { workflowId?: string; environment?: string; limit?: number }>({
      query: (params) => ({ url: '/runs', params }),
      providesTags: ['Run'],
    }),
    getRun: builder.query<AgentRun, string>({
      query: (id) => `/runs/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Run', id }],
    }),
    cancelRun: builder.mutation<void, string>({
      query: (id) => ({ url: `/runs/${id}/cancel`, method: 'POST' }),
      invalidatesTags: ['Run'],
    }),
    retryRun: builder.mutation<AgentRun, string>({
      query: (id) => ({ url: `/runs/${id}/retry`, method: 'POST' }),
      invalidatesTags: ['Run'],
    }),
    getDeployments: builder.query<Deployment[], { workflowId?: string; environment?: string }>({
      query: (params) => ({ url: '/deployments', params }),
      providesTags: ['Deployment'],
    }),
    requestDeployment: builder.mutation<Deployment, { workflowId: string; environment: string; notes?: string }>({
      query: (body) => ({ url: '/deployments', method: 'POST', body }),
      invalidatesTags: ['Deployment'],
    }),
    approveDeployment: builder.mutation<Deployment, { id: string; notes?: string }>({
      query: ({ id, notes }) => ({ url: `/deployments/${id}/approve`, method: 'POST', body: { notes } }),
      invalidatesTags: ['Deployment'],
    }),
    rejectDeployment: builder.mutation<Deployment, { id: string; notes?: string }>({
      query: ({ id, notes }) => ({ url: `/deployments/${id}/reject`, method: 'POST', body: { notes } }),
      invalidatesTags: ['Deployment'],
    }),
    rollbackDeployment: builder.mutation<Deployment, string>({
      query: (id) => ({ url: `/deployments/${id}/rollback`, method: 'POST' }),
      invalidatesTags: ['Deployment'],
    }),
    getAuditLogs: builder.query<AuditLog[], { orgId: string; limit?: number; offset?: number }>({
      query: (params) => ({ url: '/audit-logs', params }),
      providesTags: ['AuditLog'],
    }),
    getEvalRuns: builder.query<EvalRun[], { workflowId?: string }>({
      query: (params) => ({ url: '/eval-runs', params }),
      providesTags: ['EvalRun'],
    }),
    getEvalCases: builder.query<EvalCase[], string>({
      query: (evalRunId) => `/eval-runs/${evalRunId}/cases`,
      providesTags: ['EvalRun'],
    }),
    getUsers: builder.query<User[], { orgId: string }>({
      query: ({ orgId }) => ({ url: '/users', params: { orgId } }),
      providesTags: ['User'],
    }),
  }),
});

export const {
  useGetWorkflowsQuery,
  useGetWorkflowQuery,
  useCreateWorkflowMutation,
  useUpdateWorkflowMutation,
  useDeleteWorkflowMutation,
  useGetRunsQuery,
  useGetRunQuery,
  useCancelRunMutation,
  useRetryRunMutation,
  useGetDeploymentsQuery,
  useRequestDeploymentMutation,
  useApproveDeploymentMutation,
  useRejectDeploymentMutation,
  useRollbackDeploymentMutation,
  useGetAuditLogsQuery,
  useGetEvalRunsQuery,
  useGetEvalCasesQuery,
  useGetUsersQuery,
} = apiSlice;
