/**
The interface segregation principle emphases  that an interface or an object should not be forced to hold method that it won't necessarily need of inheritance
 */

//example of violation of interface segregation principle

class UserInfo {
  getUserNames() {}
  getUserEmail() {}
  setPassword() {}
}
class UserMartialStatus extends UserInfo {
  isMarried() {}
}
//from the above snippet UserMartialStatus is forced to have sendEmail & trackUsersActivities but when we are checking
//for someone martial status we won't need to track their activities and send them the email, may be for for email method
//in future we would like to send an email informing them their martial status but for now I don't think is necessary to have it

//correction of the isr
class UserInfoCorrectVersion {
  getUserNames() {}
  getUserEmail() {}
}

class UserMartialStatus2 extends UserInfoCorrectVersion {
  isMarried() {}
}

const martialStatusCheck = new UserMartialStatus2();
console.log(martialStatusCheck.isMarried());
