<template>
  <div class="container">
    <h1>This is demo form</h1>

    <form @submit.prevent="handleSubmit">
      <div class="form-group mb-3">
        <label for="userName">Email address</label>
        <input type="text" class="form-control" id="userName" v-model="userName">
      </div>

      <div class="form-group mb-3">
        <label for="description">Description</label>
        <textarea class="form-control" id="description" rows="3" v-model="description"></textarea>
      </div>

      <div class="form-check mb-3">
        <input type="checkbox" class="form-check-input" id="isRemember" v-model="isRemember">
        <label class="form-check-label" for="isRemember">Remember me</label>
      </div>

      <p class="alert alert-success">Which city do you want to live?</p>
      <div class="form-check mb-3">
        <input type="checkbox" class="form-check-input" id="hcm" value="HCM" v-model="cities">
        <label class="form-check-label" for="hcm">HCM</label>
      </div>
      <div class="form-check mb-3">
        <input type="checkbox" class="form-check-input" id="hn" value="HN" v-model="cities">
        <label class="form-check-label" for="hn">HN</label>
      </div>
      <div class="form-check mb-3">
        <input type="checkbox" class="form-check-input" id="ct" value="CT" v-model="cities">
        <label class="form-check-label" for="ct">CT</label>
      </div>

      <p class="alert alert-success">You are ...</p>
      <div class="form-check mb-3">
        <input class="form-check-input" type="radio" id="poor" value="Poor" v-model="youAre">
        <label class="form-check-label" for="poor">
          Poor
        </label>
      </div>

      <div class="form-check mb-3">
        <input class="form-check-input" type="radio" id="very-poor" value="Very poor" v-model="youAre">
        <label class="form-check-label" for="very-poor">
          Very poor
        </label>
      </div>

      <button type="submit" class="btn btn-primary">Submit</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "DemoForm",
  data() {
    return {
      userName: "",
      description: "",
      isRemember: false,
      cities: [],
      youAre: ""
    }
  },
  methods: {
    handleSubmit() {
      console.log("User name: ", this.userName);
      console.log("Description: ", this.description);
      console.log("Remember me: ", this.isRemember);
      console.log("Cities: ", this.cities);
      console.log("You are: ", this.youAre);
    }
  }
}
</script>

<style scoped></style>