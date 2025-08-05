<template>
  <newsletter-form
    :theme="{
      container: 'newsletter ',
      button: 'py-4',
      top: 'text-6xl',
    }"
    @subscribed="log"
    headerText=""
    buttonText="Sign up"
    inputPlaceholder="Your e-mail adress"
  >
    <template #top>
      <h2 class="text-3xl md:text-6xl mb-4 text-primary">Subscribe</h2>
    </template>
    <template #description>
      <p class="text-primary md:text-xl mb-4">
        Sign up to be the first to know about our updates.
      </p>
    </template>
    <template #button-icon>
      <!-- icon component -->
    </template>
    <template #bottom>
      <transition name="fade" mode="out-in">
        <p v-if="subscribed" class="mt-4 text-primary">
          Thank you for the subscription!
        </p>
        <p v-else-if="memberExists" class="mt-4 text-primary">
          You're already signed up!
        </p>
      </transition>
    </template>
  </newsletter-form>
  <!-- <div id="mc_embed_shell">
    <div id="mc_embed_signup">
      <form
        @submit.prevent="submitForm"
        action="https://pangaeayouth.us18.list-manage.com/subscribe/post?u=9f69b9653932c408f822a4db2&amp;id=836c54c54d&amp;f_id=000d22e7f0"
        method="post"
        id="mc-embedded-subscribe-form"
        name="mc-embedded-subscribe-form"
        class="validate"
        target="_self"
        novalidate=""
      >
        <div id="mc_embed_signup_scroll">
          <h2>Subscribe</h2>
          <div class="indicates-required">
            <span class="asterisk">*</span> indicates required
          </div>
          <div class="mc-field-group">
            <label for="mce-EMAIL"
              >Email Address <span class="asterisk">*</span></label
            >
            <input
              v-model="email"
              type="email"
              name="EMAIL"
              class="required email"
              id="mce-EMAIL"
              required
            />
          </div>
          <div id="mce-responses" class="clear foot">
            <div
              class="response"
              id="mce-error-response"
              style="display: none"
            ></div>
            <div
              class="response"
              id="mce-success-response"
              style="display: none"
            ></div>
          </div>
          <div aria-hidden="true" style="position: absolute; left: -5000px">
            <input
              type="text"
              name="b_9f69b9653932c408f822a4db2_836c54c54d"
              tabindex="-1"
              value=""
            />
          </div>
          <div class="optionalParent">
            <div class="clear foot">
              <input
                type="submit"
                name="subscribe"
                id="mc-embedded-subscribe"
                class="button"
                value="Subscribe"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  </div> -->
</template>
<script setup>
const subscribed = ref(false);
const memberExists = ref(false);
const log = (e) => {
  if (e.statusMessage === "Member Exists") {
    memberExists.value = true;
    subscribed.value = false;
  } else {
    memberExists.value = false;
    subscribed.value = true;
  }
};
</script>

<style>
.newsletter {
  @apply container mx-auto flex items-center justify-center flex-col my-20;
}
.newsletter h2 {
  @apply text-3xl md:text-6xl;
}

.newsletter input {
  border: 1px solid #6a02c6;
  border-radius: 30px;
  padding: 10px 15px;
  max-width: 600px;
  width: 100%;
  margin-bottom: 10px;
}

.newsletter button {
  max-width: 600px;
  width: 100%;
  background-color: #12cc62;
  border-radius: 30px;
  padding: 10px 15px;
  color: white;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease-in;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
