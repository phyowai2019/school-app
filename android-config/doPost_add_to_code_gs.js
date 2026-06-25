// ================================================================
//  ADD THIS TO YOUR code.gs  — doPost function
//  Mobile App ကနေ fetch() နဲ့ call လုပ်တဲ့အခါ ဒီ function ကို သုံးမည်
// ================================================================

function doPost(e) {
  try {
    var func = e.parameter.func || '';
    var args = JSON.parse(e.parameter.args || '[]');
    
    // Allowed functions (security list)
    var allowed = [
      'login','getSettings','saveSettings','saveSetting',
      'getDashboardStats','getTodayAttendanceSummary',
      'getAllStudents','getStudent','saveStudent','deleteStudent','getNextStudentId',
      'searchStudents','searchStudentsAdvanced',
      'getStudentScores','saveScores','getStudentDailyHistory','getStudentAttSummary',
      'getDailyRoll','saveDailyRoll',
      'getTeacherDailyRoll','saveTeacherDailyRoll','getTeacherAttHistory',
      'saveMonthlyAtt',
      'getTimetable','saveTimetableRow','deleteTimetableRow',
      'getTeacherSchedule','saveTeacherScheduleRow',
      'getAllTeachers','saveTeacher','deleteTeacher','getNextTeacherId',
      'getTeacherWorkload','saveTeacherWorkload','getTeachersForGrade',
      'getNotifications','sendNotification','markNotifRead','deleteNotification','getUnreadCount',
      'getReportCard','getStudentForIDCard',
      'getSchoolSummary',
      'getAcademicYears','setAcademicYear','archiveAndNewYear','compareYears',
      'getDuties','saveDuty','deleteDuty',
      'getCommittees','saveCommittee','deleteCommittee',
      'getFinanceGroups','saveFinanceGroup','deleteFinanceGroup',
      'getFinanceData','saveFinanceIncome','deleteFinanceIncome',
      'saveFinanceExpense','deleteFinanceExpense',
      'getRolePerms','saveRolePerms',
      'getConstants','fixDuplicateDateCols','fixIdColumnsFormat',
      'getAllSheetNames','deleteSheetByName','fixDOBFormat'
    ];
    
    if (allowed.indexOf(func) < 0) {
      return _jsonResp({ ok: false, error: 'Function not allowed: ' + func });
    }
    
    // Call the function dynamically
    var fn = this[func];
    if (typeof fn !== 'function') {
      return _jsonResp({ ok: false, error: 'Function not found: ' + func });
    }
    
    var result = fn.apply(this, args);
    return _jsonResp(result);
    
  } catch(ex) {
    return _jsonResp({ ok: false, error: ex.message });
  }
}

function _jsonResp(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// doGet မပြောင်းပဲ ထားရမည် — Web App ကိုသုံးနေတဲ့သူများအတွက်
// function doGet(e) { ... } // ← မပြောင်းနဲ့
