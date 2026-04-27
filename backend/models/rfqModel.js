let rfqs = [];

const createRFQ = (data) => {
  const newRFQ = {
    id: Date.now(),
    ...data,
    bids: [],
    status: "Active"
  };
  rfqs.push(newRFQ);
  return newRFQ;
};

const getAllRFQs = () => rfqs;

const getRFQById = (id) => rfqs.find(r => r.id == id);

module.exports = { createRFQ, getAllRFQs, getRFQById };