import type { Core } from "@strapi/strapi";

const allowedMediaTypes = [
    "image/*",
    "video/*",
    "audio/*",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.*",
    "text/plain",
    "text/csv",
];

const deniedTypes = [
    "image/svg+xml",
    "application/vnd.microsoft.portable-executable",
    "application/x-msdownload",
    "application/x-msdos-program",
    "application/x-executable",
    "application/x-dosexec",
    "application/x-sh",
    "text/x-shellscript",
    "application/x-mach-binary",
];

const config = ({
    env,
}: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
    "users-permissions": {
        config: {
            jwtManagement: "refresh",
            sessions: {
                httpOnly: true,
            },
        },
    },
    upload: {
        config: {
            security: {
                allowedTypes: allowedMediaTypes,
                deniedTypes,
            },
        },
    },

    // Strapi REST Cache Configuration
    "rest-cache": {
        config: {
            provider: {
                name: "memory",
                options: {
                    maxSize: 1000,
                    ttl: 3600000,
                },
            },

            strategy: {
                // Default cache duration: 1 hour
                maxAge: 3600000,

                // Enable cache debugging headers
                enableXCacheHeaders: true,

                // Include query parameters in cache keys
                keys: {
                    useQueryParams: true,
                },

                contentTypes: [
                    {
                        contentType:
                            "api::navigation-setting.navigation-setting",
                        maxAge: 3600000,
                    },
                    {
                        contentType: "api::site-setting.site-setting",
                        maxAge: 3600000,
                    },
                    {
                        contentType: "api::homepage.homepage",
                        maxAge: 900000,
                    },
                ],
            },
        },
    },
});

export default config;
