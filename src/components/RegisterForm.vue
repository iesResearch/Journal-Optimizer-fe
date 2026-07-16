<script setup lang="ts">
import { z } from 'zod'

const emit = defineEmits<{
  goLogin: []
  registerSuccess: []
}>()

const COUNTRY_LIST = [
  'Afghanistan',
  'Åland Islands',
  'Albania',
  'Algeria',
  'American Samoa',
  'Andorra',
  'Angola',
  'Anguilla',
  'Antarctica',
  'Antigua & Barbuda',
  'Argentina',
  'Armenia',
  'Aruba',
  'Australia',
  'Austria',
  'Azerbaijan',
  'Bahamas',
  'Bahrain',
  'Bangladesh',
  'Barbados',
  'Belarus',
  'Belgium',
  'Belize',
  'Benin',
  'Bermuda',
  'Bhutan',
  'Bolivia',
  'Bosnia & Herzegovina',
  'Botswana',
  'Bouvet Island',
  'Brazil',
  'British Indian Ocean Territory',
  'British Virgin Islands',
  'Brunei',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cambodia',
  'Cameroon',
  'Canada',
  'Cape Verde',
  'Caribbean Netherlands',
  'Cayman Islands',
  'Central African Republic',
  'Chad',
  'Chile',
  'China',
  'Christmas Island',
  'Cocos (Keeling) Islands',
  'Colombia',
  'Comoros',
  'Congo - Brazzaville',
  'Congo - Kinshasa',
  'Cook Islands',
  'Costa Rica',
  'Côte d’Ivoire',
  'Croatia',
  'Cuba',
  'Curaçao',
  'Cyprus',
  'Czechia',
  'Denmark',
  'Djibouti',
  'Dominica',
  'Dominican Republic',
  'Ecuador',
  'Egypt',
  'El Salvador',
  'Equatorial Guinea',
  'Eritrea',
  'Estonia',
  'Eswatini',
  'Ethiopia',
  'Falkland Islands',
  'Faroe Islands',
  'Fiji',
  'Finland',
  'France',
  'French Guiana',
  'French Polynesia',
  'French Southern Territories',
  'Gabon',
  'Gambia',
  'Georgia',
  'Germany',
  'Ghana',
  'Gibraltar',
  'Greece',
  'Greenland',
  'Grenada',
  'Guadeloupe',
  'Guam',
  'Guatemala',
  'Guernsey',
  'Guinea',
  'Guinea-Bissau',
  'Guyana',
  'Haiti',
  'Heard & McDonald Islands',
  'Honduras',
  'Hong Kong SAR China',
  'Hungary',
  'Iceland',
  'India',
  'Indonesia',
  'Iran',
  'Iraq',
  'Ireland',
  'Isle of Man',
  'Israel',
  'Italy',
  'Jamaica',
  'Japan',
  'Jersey',
  'Jordan',
  'Kazakhstan',
  'Kenya',
  'Kiribati',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Latvia',
  'Lebanon',
  'Lesotho',
  'Liberia',
  'Libya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Macao SAR China',
  'Madagascar',
  'Malawi',
  'Malaysia',
  'Maldives',
  'Mali',
  'Malta',
  'Marshall Islands',
  'Martinique',
  'Mauritania',
  'Mauritius',
  'Mayotte',
  'Mexico',
  'Micronesia',
  'Moldova',
  'Monaco',
  'Mongolia',
  'Montenegro',
  'Montserrat',
  'Morocco',
  'Mozambique',
  'Myanmar (Burma)',
  'Namibia',
  'Nauru',
  'Nepal',
  'Netherlands',
  'New Caledonia',
  'New Zealand',
  'Nicaragua',
  'Niger',
  'Nigeria',
  'Niue',
  'Norfolk Island',
  'North Korea',
  'North Macedonia',
  'Northern Mariana Islands',
  'Norway',
  'Oman',
  'Pakistan',
  'Palau',
  'Palestinian Territories',
  'Panama',
  'Papua New Guinea',
  'Paraguay',
  'Peru',
  'Philippines',
  'Pitcairn Islands',
  'Poland',
  'Portugal',
  'Puerto Rico',
  'Qatar',
  'Réunion',
  'Romania',
  'Russia',
  'Rwanda',
  'Samoa',
  'San Marino',
  'São Tomé & Príncipe',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'Seychelles',
  'Sierra Leone',
  'Singapore',
  'Sint Maarten',
  'Slovakia',
  'Slovenia',
  'Solomon Islands',
  'Somalia',
  'South Africa',
  'South Georgia & South Sandwich Islands',
  'South Korea',
  'South Sudan',
  'Spain',
  'Sri Lanka',
  'St. Barthélemy',
  'St. Helena',
  'St. Kitts & Nevis',
  'St. Lucia',
  'St. Martin',
  'St. Pierre & Miquelon',
  'St. Vincent & Grenadines',
  'Sudan',
  'Suriname',
  'Svalbard & Jan Mayen',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Tanzania',
  'Thailand',
  'Timor-Leste',
  'Togo',
  'Tokelau',
  'Tonga',
  'Trinidad & Tobago',
  'Tunisia',
  'Turkey',
  'Turkmenistan',
  'Turks & Caicos Islands',
  'Tuvalu',
  'U.S. Outlying Islands',
  'U.S. Virgin Islands',
  'Uganda',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Uruguay',
  'Uzbekistan',
  'Vanuatu',
  'Vatican City',
  'Venezuela',
  'Vietnam',
  'Wallis & Futuna',
  'Western Sahara',
  'Yemen',
  'Zambia',
  'Zimbabwe',
]

const userStore = useUserStore()

const registerSchema = z.object({
  email: z.email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  country: z.string().refine(
    val => COUNTRY_LIST.includes(val),
    { message: 'Please select a country' },
  ),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'], // path of error
})

const isLoadingRegister = ref(false)
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const selectedCountry = ref('')
const message = ref<{ text: string, severity: 'error' | 'warn' } | null>(null)

async function handleRegister() {
  const parsedSchema = registerSchema.safeParse({
    email: email.value,
    password: password.value,
    confirmPassword: confirmPassword.value,
    country: selectedCountry.value,
  })

  if (!parsedSchema.success) {
    message.value = {
      text: parsedSchema.error.issues[0]?.message ?? 'Invalid input',
      severity: 'warn',
    }
    console.log(parsedSchema)
    // console.log(parsedSchema.error.issues)
    return
  }

  message.value = null
  isLoadingRegister.value = true

  const result = await apiRegisterUser({
    account: email.value,
    password: password.value,
    name: email.value,
    country: selectedCountry.value,
    permission: 'user',
    email: email.value,
    description: '',
  })

  // console.log('handleRegister', result)
  if (result.ok) {
    message.value = null
    emit('registerSuccess')
    return
  }

  // !result.ok
  if (result.reason === 'unknown') {
    message.value = {
      text: 'Something went wrong, please try again later',
      severity: 'error',
    }
  }
  else if (result.reason === 'account already exists') {
    message.value = {
      text: 'Account already exists',
      severity: 'error',
    }
  }

  isLoadingRegister.value = false
}
</script>

<template>
  <div>
    <form class="mx-auto w-[300px] flex flex-col gap-4" @submit.prevent="handleRegister">
      <InputText
        v-model="email"
        size="large"
        class=""
        name="JO_RegisterAccount"
        type="text"
        placeholder="Email"
        variant="filled"
        autocomplete="JO_RegisterAccount"
      />
      <InputText
        v-model="password"
        size="large"
        class=""
        name="JO_RegisterPassword"
        type="password"
        placeholder="Password"
        variant="filled"
        autocomplete="JO_RegisterPassword"
      />
      <InputText
        v-model="confirmPassword"
        size="large"
        class=""
        name="JO_RegisterConfirmPassword"
        type="password"
        placeholder="Confirm Password"
        variant="filled"
        autocomplete="JO_RegisterConfirmPassword"
      />

      <Select
        v-model="selectedCountry"
        :options="COUNTRY_LIST"
        placeholder="Select a Country"
        class="w-full"
      />

      <Message
        v-if="message"
        :severity="message.severity"
        pt:text="!text-sm"
      >
        {{ message.text }}
      </Message>

      <Button
        label="Sign up"
        class="tracking-wider"
        type="submit"
        size="large"
        :pt="{
          label: {
            class: 'uppercase !font-550',
            style: 'font-weight: 550',
          },
        }"
        :loading="isLoadingRegister"
      />
    </form>
    <p class="mt-4 cursor-pointer text-center text-sm text-blue-600 hover:underline" @click="emit('goLogin')">
      Already have an account? Sign in
    </p>
  </div>
</template>

<style scoped>

</style>
