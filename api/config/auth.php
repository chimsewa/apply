<?php

return [

    'defaults' => [
        'guard' => 'applicant',
        'passwords' => 'applicants',
    ],

    'guards' => [
        'applicant' => [
            'driver' => 'sanctum', // or 'session' if you're using sessions
            'provider' => 'applicants',
        ],

        'api' => [
            'driver' => 'sanctum',
            'provider' => 'users',
        ],
    ],

    'providers' => [
        'applicants' => [
            'driver' => 'eloquent',
            'model' => App\Models\Applicant::class,
        ],

        'users' => [
            'driver' => 'eloquent',
            'model' => env('AUTH_MODEL', App\Models\User::class),
        ],
    ],

    'passwords' => [
        'users' => [
            'provider' => 'users',
            'table' => env('AUTH_PASSWORD_RESET_TOKEN_TABLE', 'password_reset_tokens'),
            'expire' => 60,
            'throttle' => 60,
        ],
        'applicants' => [
            'provider' => 'applicants',
            'table' => 'password_reset_tokens',
            'expire' => 60,
            'throttle' => 60,
        ],
    ],

    'password_timeout' => env('AUTH_PASSWORD_TIMEOUT', 10800),

];
