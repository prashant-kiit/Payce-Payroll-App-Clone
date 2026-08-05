function getFilterEmployeeCriteria(query) {
  let filterCriteria = query;

  Object.entries(filterCriteria).map(([key, value]) => {
    if (value === "") {
      delete filterCriteria[key];
    }
  });

  if (
    filterCriteria.hasOwnProperty("minCTC") &&
    filterCriteria.hasOwnProperty("maxCTC")
  ) {
    filterCriteria.ctc = {
      $gte: parseInt(filterCriteria["minCTC"]),
      $lte: parseInt(filterCriteria["maxCTC"]),
    };

    delete filterCriteria["minCTC"];
    delete filterCriteria["maxCTC"];
  }

  if (
    filterCriteria.hasOwnProperty("minCTC") &&
    !filterCriteria.hasOwnProperty("maxCTC")
  ) {
    filterCriteria.ctc = {
      $gte: parseInt(filterCriteria["minCTC"]),
    };

    delete filterCriteria["minCTC"];
  }

  if (
    !filterCriteria.hasOwnProperty("minCTC") &&
    filterCriteria.hasOwnProperty("maxCTC")
  ) {
    filterCriteria.ctc = {
      $lt: parseInt(filterCriteria["maxCTC"]),
    };

    delete filterCriteria["maxCTC"];
  }

  return filterCriteria;
}

export default getFilterEmployeeCriteria;
