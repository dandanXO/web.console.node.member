<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { object, string } from 'yup'
import { toTypedSchema } from '@vee-validate/yup'
import { useI18n } from 'vue-i18n'
import BaseModal from '@/components/BaseModal/BaseModal.vue'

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

const { defineField, handleSubmit, errors, resetForm } = useForm({
  validationSchema,
})
const [oldPassword, oldPasswordAttrs] = defineField('oldPassword')
const [newPassword, newPasswordAttrs] = defineField('newPassword')
const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword')

const modalRef = ref<InstanceType<typeof BaseModal>>()
const showErrors = ref(false)

const handleClearInputs = () => {
  resetForm()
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
  modalRef.value?.close()
  handleClearInputs()
}

defineExpose({
  showModal() {
    modalRef.value?.showModal()
  },
})
</script>
<template>
  <BaseModal
    ref="modalRef"
    :title="$t('personalInfo.changePassword')"
    :show-close-button="true"
    :confirm-button-text="$t('personalInfo.confirmUpdate')"
    :cancel-button-text="$t('personalInfo.clear')"
    :show-confirm-button="false"
    :show-cancel-button="false"
    @on-close-modal="handleCloseModal"
    @on-confirm-modal="handleConfirmUpdatePassword"
    body-class="border-t border-[#E8E8E8]"
    class="max-w-[350px]"
  >
    <div class="flex flex-col">
      <div
        class="\ flex flex-col gap-[10px] px-5 pt-[15px] font-noto-sans-tc text-[13px] text-txt-card-base"
      >
        <div class="flex h-[47px] flex-col">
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
        <div class="flex h-[47px] flex-col">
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
        <div class="flex h-[47px] flex-col">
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
      <div class="mb-[-10px] flex items-center justify-center gap-[5px] pt-[10px]">
        <!-- BaseModal 的 action 有個pt 10px高度，所以需要用 mb-[-10px] 減去, 這樣modal底部才能還原padding 10px -->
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
  </BaseModal>
</template>
