package com.it.rmu.service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.it.rmu.entity.BookingEntity;
import com.it.rmu.model.BookingRequestModel;
import com.it.rmu.model.BookingResponseModel;
import com.it.rmu.repository.BookingRepository;

import jakarta.transaction.Transactional;

@Service
public class BookingService {

	@Autowired
	private BookingRepository bookingRepository;

	@Transactional
	public Integer save(BookingRequestModel bookingRequest) {

		Integer response = null;

		if(null != bookingRequest) {
			BookingEntity bookingEntity = new BookingEntity();
			bookingEntity.setUserId(bookingRequest.getUserId());
			bookingEntity.setBookingName(bookingRequest.getBookingName());
			bookingEntity.setBookingPhone(bookingRequest.getBookingPhone());
			bookingEntity.setBookingEmail(bookingRequest.getBookingEmail());
			bookingEntity.setBookingDate(bookingRequest.getBookingDate());
			bookingEntity.setBookingTime(bookingRequest.getBookingTime());
			bookingEntity.setBookingStatus(null != bookingRequest.getBookingStatus() ? bookingRequest.getBookingStatus() : "รอการยืนยัน");
			bookingEntity.setCreateBy("Joey");
			bookingEntity.setCreateDate(new Date());
			bookingEntity.setUpdateBy("Joey Update");
			bookingEntity.setUpdateDate(new Date());

			bookingEntity = bookingRepository.save(bookingEntity);
			response = bookingEntity.getId();
		}

		return response;
	}

	public List<BookingResponseModel> getAll() {

		List<BookingResponseModel> response = null;

		List<BookingEntity> entitys = bookingRepository.findAll();

		if(null != entitys) {
			response = new ArrayList<>();
			for(BookingEntity booking : entitys) {
				response.add(toResponse(booking));
			}
		}

		return response;
	}

	public BookingResponseModel getByBookingId(Integer bookingId) {

		BookingResponseModel response = null;

		Optional<BookingEntity> entity = bookingRepository.findById(bookingId);

		if(entity.isPresent()) {
			response = toResponse(entity.get());
		}

		return response;
	}

	public List<BookingResponseModel> getBookingByUserId(Integer userId) {

		List<BookingResponseModel> response = null;

		List<BookingEntity> entitys = bookingRepository.findByUserId(userId);

		if(null != entitys) {
			response = new ArrayList<>();
			for(BookingEntity booking : entitys) {
				response.add(toResponse(booking));
			}
		}

		return response;
	}

	@Transactional
	public Integer update(BookingRequestModel bookingRequest, Integer bookingId) {

		Integer response = null;

		Optional<BookingEntity> bookingEntity = bookingRepository.findById(bookingId);
		if(bookingEntity.isPresent()) {
			BookingEntity booking = bookingEntity.get();
			booking.setUserId(null != bookingRequest.getUserId() ? bookingRequest.getUserId() : booking.getUserId());
			booking.setBookingStatus(null != bookingRequest.getBookingStatus() ? bookingRequest.getBookingStatus() : booking.getBookingStatus());
			booking.setBookingName(null != bookingRequest.getBookingName() ? bookingRequest.getBookingName() : booking.getBookingName());
			booking.setBookingPhone(null != bookingRequest.getBookingPhone() ? bookingRequest.getBookingPhone() : booking.getBookingPhone());
			booking.setBookingEmail(null != bookingRequest.getBookingEmail() ? bookingRequest.getBookingEmail() : booking.getBookingEmail());
			booking.setBookingDate(null != bookingRequest.getBookingDate() ? bookingRequest.getBookingDate() : booking.getBookingDate());
			booking.setBookingTime(null != bookingRequest.getBookingTime() ? bookingRequest.getBookingTime() : booking.getBookingTime());
			booking.setUpdateBy("Joey Update New");
			booking.setUpdateDate(new Date());

			booking = bookingRepository.save(booking);
			response = booking.getId();
		}

		return response;
	}

	@Transactional
	public Integer delete(Integer bookingId) {
		Integer response = null;
		if(null != bookingId) {
			bookingRepository.deleteByBookingId(bookingId);
			response = bookingId;
		}
		return response;
	}

	private BookingResponseModel toResponse(BookingEntity booking) {
		BookingResponseModel object = new BookingResponseModel();
		object.setId(booking.getId());
		object.setUserId(booking.getUserId());
		object.setBookingStatus(booking.getBookingStatus());
		object.setBookingName(booking.getBookingName());
		object.setBookingPhone(booking.getBookingPhone());
		object.setBookingEmail(booking.getBookingEmail());
		object.setBookingDate(booking.getBookingDate());
		object.setBookingTime(booking.getBookingTime());
		return object;
	}

}
