package com.it.rmu.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.it.rmu.model.BookingRequestModel;
import com.it.rmu.model.ResponseModel;
import com.it.rmu.service.BookingService;

@RestController
@RequestMapping("/booking")
public class BookingController {

	@Autowired
	private BookingService bookingService;

	@PostMapping("/save")
	public ResponseModel save(@RequestBody BookingRequestModel bookingRequest) {
		ResponseModel response = new ResponseModel();

		try {
			response.setData(bookingService.save(bookingRequest));
			response.setStatus("SUCCESS");
		} catch (Exception e) {
			response.setStatus("ERROR");
			response.setMessage(e.getMessage());
		}

		return response;
	}

	@GetMapping("/getAllBooking")
	public ResponseModel getAllBooking() {
		ResponseModel response = new ResponseModel();

		try {
			response.setData(bookingService.getAll());
			response.setStatus("SUCCESS");
		} catch (Exception e) {
			response.setStatus("ERROR");
			response.setMessage(e.getMessage());
		}

		return response;
	}

	@GetMapping("/getByBookingId")
	public ResponseModel getByBookingId(@RequestParam(name = "bookingId") Integer bookingId) {
		ResponseModel response = new ResponseModel();

		try {
			response.setData(bookingService.getByBookingId(bookingId));
			response.setStatus("SUCCESS");
		} catch (Exception e) {
			response.setStatus("ERROR");
			response.setMessage(e.getMessage());
		}

		return response;
	}

	@GetMapping("/getBookingByUserId")
	public ResponseModel getBookingByUserId(@RequestParam(name = "userId") Integer userId) {
		ResponseModel response = new ResponseModel();

		try {
			response.setData(bookingService.getBookingByUserId(userId));
			response.setStatus("SUCCESS");
		} catch (Exception e) {
			response.setStatus("ERROR");
			response.setMessage(e.getMessage());
		}

		return response;
	}

	@PutMapping("/update/{bookingId}")
	public ResponseModel update(@RequestBody BookingRequestModel bookingRequest, @PathVariable Integer bookingId) {
		ResponseModel response = new ResponseModel();

		try {
			response.setData(bookingService.update(bookingRequest, bookingId));
			response.setStatus("SUCCESS");
		} catch (Exception e) {
			response.setStatus("ERROR");
			response.setMessage(e.getMessage());
		}

		return response;
	}

	@DeleteMapping("/delete")
	public ResponseModel delete(@RequestParam(name = "id") Integer id) {
		ResponseModel response = new ResponseModel();

		try {
			response.setData(bookingService.delete(id));
			response.setStatus("SUCCESS");
		} catch (Exception e) {
			response.setStatus("ERROR");
			response.setMessage(e.getMessage());
		}

		return response;
	}

}
