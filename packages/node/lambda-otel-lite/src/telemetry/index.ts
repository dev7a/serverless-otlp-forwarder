export { initTelemetry, getLambdaResource } from '../internal/telemetry/init';
export {
  LambdaSpanProcessor,
  type LambdaSpanProcessorConfig,
} from '../internal/telemetry/processor';
export type { TelemetryCompletionHandler } from '../internal/telemetry/completion';
export { ProcessorMode, resolveProcessorMode } from '../mode';
