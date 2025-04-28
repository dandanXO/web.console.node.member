<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { object, string } from 'yup'
import { toTypedSchema } from '@vee-validate/yup'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const validationSchema = toTypedSchema(
  object({
    oldPassword: string().required(t('personalInfo.pleaseEnterCurrentPassword')),
    newPassword: string()
      .required(t('personalInfo.pleaseEnterNewPassword'))
      .min(4, t('personalInfo.passwordRequirementsDescription'))
      .matches(/[A-Za-z]/, t('personalInfo.passwordRequirementsDescription'))
      .matches(/[0-9]/, t('personalInfo.passwordRequirementsDescription')),
    confirmPassword: string()
      .required(t('personalInfo.pleaseEnterConfirmPassword'))
      .test('passwords-match', t('personalInfo.passwordMismatch'), function (value) {
        return value === this.parent.newPassword
      }),
  }),
)

const { defineField, handleSubmit, errors } = useForm({
  validationSchema,
})
const [oldPassword, oldPasswordAttrs] = defineField('oldPassword')
const [newPassword, newPasswordAttrs] = defineField('newPassword')
const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword')

const dialogRef = ref<HTMLDialogElement | null>(null)
const showErrors = ref(false)

const handleClearInputs = () => {
  oldPassword.value = ''
  newPassword.value = ''
  confirmPassword.value = ''
  showErrors.value = false
}

const handleConfirmUpdatePassword = handleSubmit(
  (values) => {
    console.log(values)
  },
  () => {
    showErrors.value = true
  },
)

const handleCloseModal = () => {
  dialogRef.value?.close()
  handleClearInputs()
}

defineExpose({
  showModal() {
    if (dialogRef.value) {
      dialogRef.value.show()
    }
  },
})
</script>
<template>
  <dialog ref="dialogRef" class="modal bg-[#00000066]">
    <div class="flex h-[281px] w-[350px] flex-col rounded-[20px] bg-white">
      <div
        class="flex h-[50px] items-center justify-between border-b border-[#E8E8E8] pl-5 pr-[5px]"
      >
        <div class="text-txt-card-title flex items-center font-noto-sans-tc text-[16px] font-bold">
          {{ $t('personalInfo.changePassword') }}
        </div>
        <img
          class="h-[40px] w-[40px] cursor-pointer p-[10px]"
          src="@/assets/images/modal-close-icon.svg"
          alt="close button"
          @click="handleCloseModal"
        />
      </div>
      <div
        class="flex max-h-[191px] min-h-[191px] flex-col gap-[10px] px-5 py-[15px] font-noto-sans-tc text-[13px] text-txt-card-base"
      >
        <div class="flex h-[47px] flex-col gap-1">
          <div class="flex items-center gap-2.5">
            <label for="oldPassword" class="min-w-[91px] font-medium">
              {{ $t('personalInfo.enterOldPassword') }}
            </label>
            <input
              type="password"
              v-model="oldPassword"
              v-bind="oldPasswordAttrs"
              className="input input-bordered border-[#DDD] text-txt-placeholder bg-[#F8F8F8] w-[208px] h-[25px] rounded-[3px] px-2 py-[3px] focus:outline-none [&::-ms-reveal]:hidden [&::-ms-clear]:hidden [&::-webkit-contacts-auto-fill-button]:hidden [&::-webkit-credentials-auto-fill-button]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden [&::-webkit-textfield-decoration-container]:hidden"
              required
            />
          </div>
          <div
            v-show="showErrors && errors.oldPassword"
            class="pl-[100px] text-xs font-medium text-txt-attention"
          >
            {{ errors.oldPassword }}
          </div>
        </div>
        <div class="flex h-[47px] flex-col gap-1">
          <div class="flex items-center gap-2.5">
            <label for="newPassword" class="min-w-[91px] font-medium">
              {{ $t('personalInfo.enterNewPassword') }}
            </label>
            <input
              type="password"
              v-model="newPassword"
              v-bind="newPasswordAttrs"
              className="input input-bordered border-[#DDD] text-txt-placeholder bg-[#F8F8F8] w-[208px] h-[25px] rounded-[3px] px-2 py-[3px] focus:outline-none [&::-ms-reveal]:hidden [&::-ms-clear]:hidden [&::-webkit-contacts-auto-fill-button]:hidden [&::-webkit-credentials-auto-fill-button]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden [&::-webkit-textfield-decoration-container]:hidden"
              required
            />
          </div>
          <div
            v-show="showErrors && errors.newPassword"
            class="pl-[100px] text-xs font-medium text-txt-attention"
          >
            {{ errors.newPassword }}
          </div>
        </div>
        <div class="flex h-[47px] flex-col gap-1">
          <div class="flex items-center gap-2.5">
            <label for="confirmPassword" class="min-w-[91px] font-medium">
              {{ $t('personalInfo.confirmNewPassword') }}
            </label>
            <input
              type="password"
              v-model="confirmPassword"
              v-bind="confirmPasswordAttrs"
              className="input input-bordered border-[#DDD] text-txt-placeholder bg-[#F8F8F8] w-[208px] h-[25px] rounded-[3px] px-2 py-[3px] focus:outline-none [&::-ms-reveal]:hidden [&::-ms-clear]:hidden [&::-webkit-contacts-auto-fill-button]:hidden [&::-webkit-credentials-auto-fill-button]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden [&::-webkit-textfield-decoration-container]:hidden"
              required
            />
          </div>
          <div
            v-show="showErrors && errors.confirmPassword"
            class="pl-[100px] text-xs font-medium text-txt-attention"
          >
            {{ errors.confirmPassword }}
          </div>
        </div>
      </div>
      <div class="flex h-[40px] items-center justify-center gap-[5px]">
        <button
          class="rounded-xl bg-[#666] px-3 py-1 text-[13px] text-white"
          @click="handleClearInputs"
        >
          {{ $t('personalInfo.clear') }}
        </button>
        <button
          class="rounded-xl bg-main-700 px-3 py-1 text-[13px] text-white"
          @click="handleConfirmUpdatePassword"
        >
          {{ $t('personalInfo.confirmUpdate') }}
        </button>
      </div>
    </div>
  </dialog>
</template>
