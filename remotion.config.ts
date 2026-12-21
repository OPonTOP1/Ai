import { Config } from '@remotion/cli/config';

Config.setConcurrency(2);
Config.setDelayRenderTimeoutInMilliseconds(120000);
Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
Config.setPixelFormat('yuv420p');
